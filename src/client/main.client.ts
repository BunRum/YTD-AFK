import { Players, RunService } from "@rbxts/services";
import { utilities } from "@yuri/universal";
import { getTotalTime, getGains, getGemCount, getStartGemCount } from "client/afkData";

const GAIN_INTERVAL_S = 5;

const playerGui = Players.LocalPlayer.WaitForChild("PlayerGui") as PlayerGui;
const menu = playerGui.WaitForChild("AFKMenu") as AFKMenu;
const container = menu.Frame.Content.Container;
const content = menu.Frame.Content;

let elapsed = 0;

RunService.Heartbeat.Connect((dt) => {
	elapsed += dt;
	if (elapsed < 0.1) return;
	elapsed = 0;

	const totalTime = getTotalTime();
	const gains = getGains();
	const gemCount = getGemCount();
	const startGemCount = getStartGemCount();
	if (totalTime === undefined || gains === undefined || gemCount === undefined || startGemCount === undefined) return;

	container.StartedWith.Bar.Count.Text = `${utilities.commaValue(startGemCount)}`;
	container.Recieved.Bar.Count.Text = `+${utilities.commaValue(gains)}`;
	content.nextReward.Text = `Next Reward in: ${string.format("%.1f", GAIN_INTERVAL_S - (totalTime % GAIN_INTERVAL_S))}s`;
});
