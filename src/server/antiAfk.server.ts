import { Make } from "@rbxts/altmake";
import { Players, RunService, TeleportService } from "@rbxts/services";
import { Services } from "@yuri/universal";
import { Remotes } from "shared/Networking/netDefinitions";

const elapsedTimesGains: Record<number, number> = {};

const playerDatas = new Map<Player, Yuri.teleportData>();
const teleporting = new Set<Player>();

const AFK_TIMEOUT_M = 15;
const GAIN_INTERVAL_S = 5;
const GAIN_AMOUNT = 10;
const PLACE_ID = 88606829777381;

const removeData = (Player: Player) => {
	delete elapsedTimesGains[Player.UserId];
	playerDatas.delete(Player);
	teleporting.delete(Player);
};

const initializeData = (Player: Player) => {
	// removeData(Player);
	elapsedTimesGains[Player.UserId] = 0;
};

RunService.Heartbeat.Connect((dt) => {
	playerDatas.forEach((Data, Player) => {
		elapsedTimesGains[Player.UserId] += dt;
		Data.totalTime += dt;

		checkGains(Player, Data);
		checkTime(Player, Data);
	});
});

const checkGains = (Player: Player, plrData: Yuri.teleportData) => {
	const playerElapsed = elapsedTimesGains[Player.UserId];

	if (playerElapsed >= GAIN_INTERVAL_S) {
		elapsedTimesGains[Player.UserId] = 0;
		awardGains(Player, plrData);
		sendData(Player, plrData);
	}
};

const getGainAmount = () => {
	return GAIN_AMOUNT;
};

const awardGains = (Player: Player, plrData: Yuri.teleportData) => {
	const gainAmount = getGainAmount();
	const save = Services.Get("save");
	const savedItem = save.Shared.getPlayerItem(Yuri.Item.Enum.Gem, save.getPlayerData(Player));
	const savedAmount = savedItem?.Quantity ?? 0;
	const newCount = savedAmount + gainAmount;
	save.Server().UpdatePlayerData(Player, (Data) => {
		save.Shared.giveItem(Yuri.Item.Enum.Gem, (prev) => prev + gainAmount, Data)
		return Data;
	})
	// save.Server().UpdatePlayerData(Player, (Data) =>)
	// save.Server().setItemCount(Yuri.Item.Enum.Gem, newCount, Player);
	plrData.initialGain += gainAmount;
	plrData.gemCount = newCount;
};

const sendData = (Player: Player, plrData: Yuri.teleportData) => {
	Remotes.Server.Get("dataUpdated").SendToPlayer(Player, plrData);
};

const checkTime = (Player: Player, plrData: Yuri.teleportData) => {
	const joinTPData = Player.GetJoinData().TeleportData as Yuri.teleportData | undefined;
	if (plrData.totalTime - (joinTPData?.totalTime ?? 0) >= AFK_TIMEOUT_M * 60 && !teleporting.has(Player)) {
		teleporting.add(Player);
		const teleportOptions = Make("TeleportOptions");
		teleportOptions.SetTeleportData(plrData);
		const [success] = pcall(() => TeleportService.TeleportAsync(PLACE_ID, [Player], teleportOptions));
		if (success) {
			removeData(Player);
		} else {
			checkTime(Player, plrData);
		}
	}
};

const playerAdded = (Player: Player) => {
	removeData(Player);
	task.wait(2);
	const joinTPData = Player.GetJoinData().TeleportData as Yuri.teleportData | undefined;

	print(joinTPData);

	if (joinTPData) {
		for (const [i, v] of pairs(joinTPData)) {
			print(i, v);
		}
	}

	const save = Services.Get("save");
	const savedItem = save.Shared.getPlayerItem(Yuri.Item.Enum.Gem, save.getPlayerData(Player));

	const tpData: Yuri.teleportData = {
		totalTime: joinTPData?.totalTime ?? 0,
		initialGain: joinTPData?.initialGain ?? 0,
		gemCount: savedItem?.Quantity ?? 0,
	};
	
	initializeData(Player);
	
	sendData(Player, tpData);
	
	playerDatas.set(Player, tpData);
};

Players.PlayerAdded.Connect(playerAdded);
Players.PlayerRemoving.Connect((Player) => removeData(Player));
