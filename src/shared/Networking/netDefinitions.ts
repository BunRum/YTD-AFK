import Net, { CreateDefinitions } from "@rbxts/net/out";

export const Remotes = CreateDefinitions({
	dataUpdated: Net.Definitions.ServerToClientEvent<[plrData: Yuri.teleportData]>(),
	returnRequest: Net.Definitions.ClientToServerEvent()
})