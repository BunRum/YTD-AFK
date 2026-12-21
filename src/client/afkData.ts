import { RunService } from "@rbxts/services";
import { Remotes } from "shared/Networking/netDefinitions";

let totalTime: number | undefined;
let gains: number | undefined;
let gemCount: number | undefined;
let startGemCount: number | undefined;
let flag = false;

RunService.Heartbeat.Connect((dt) => {
	if (!flag) return;
	totalTime! += dt;
});

Remotes.Client.Get("dataUpdated").Connect((data) => {
	if (startGemCount === undefined) startGemCount = data.gemCount;
	gains = data.initialGain;
	gemCount = data.gemCount;
	totalTime = data.totalTime;
	flag = true;
});

export const getTotalTime = (): number | undefined => totalTime;
export const getGains = (): number | undefined => gains;
export const getGemCount = (): number | undefined => gemCount;
export const getStartGemCount = (): number | undefined => startGemCount;
