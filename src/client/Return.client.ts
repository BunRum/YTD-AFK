import { Players } from "@rbxts/services";
import { clientCore, Services } from "@yuri/universal";
import { Remotes } from "Networking/netDefinitions";

const playerGui = Players.LocalPlayer.WaitForChild("PlayerGui") as PlayerGui;
const menu = playerGui.WaitForChild("AFKMenu") as AFKMenu;
const container = menu.Frame.Content.Container;
const content = menu.Frame.Content;

clientCore.Initialize().then(() => {
	Services.Get("ui").handleButton(content.Return, () => {
		Remotes.Client.Get("returnRequest").SendToServer();
	});
});
