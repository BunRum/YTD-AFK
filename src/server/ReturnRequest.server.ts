import { TeleportService } from "@rbxts/services";
import { Remotes } from "Networking/netDefinitions";

const LOBBY_PLACE_ID = 108404043826850;

Remotes.Server.Get("returnRequest").Connect((Player: Player) => {
	const [success] = pcall(() => TeleportService.TeleportAsync(LOBBY_PLACE_ID, [Player]));
	if (!success) {
		warn("Teleport failed");
	}
});
