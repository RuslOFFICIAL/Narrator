module.exports = {
	// Long texts.
	helpText: "Narrator Bot Commands\n\nGeneral Commands:\n`/help` - Shows the bot commands.\n`/info` - Information about the lore.\n\nGuild Commands:\n`/role-create` - Create a role and add it to a server's selected roles.\n`/role-give` - Give a selected role to a member.\n`/role-take` - Take a selected role from a member.\n`/role-add` - Add a role to a server's selected roles.\n`/role-remove` - Remove a role from server's selected roles.\n`/role-list` - List server's selected roles.\n`/lottery-kick` - {kickChance}% chance to be kicked from the server. Good luck!\n`/lore` - Tells one of the parts of the server lore.\n`/lore-list` - Lists lore snippets.\n`/lore-create` - Add a new lore snippet to a server file.\n`/lore-remove` - Remove a specific lore snippet.\n`/voice-join` - Joins the selected voice channel.\n`/voice-leave` - Leaves the voice channel.\n`/soundboard-play` - Plays the selected sound in the voice channel.\n`/soundboard-stop` - Stops the sound in the voice channel.\n`/soundboard-volume` - Sets the playback volume.",

	infoText: "Servers' lores are written by members on server with the \"Manage Server\" or \"Administrator\" permission.\nThey are not created by the creator of the \"Narrator\" bot.",

	// Bot texts.
	replyBotLoading: "The bot is still loading. Please wait.",
	replyDiscordCommandsDisabled: "Discord commands are currently disabled on responded host.",
	replyCommandError: "Failed to execute the command [{commandName}]. Try again later.",
	replyGuild: "This command can only be used on servers!",
	replyVoiceNotFound: "Failed to find a voice channel with ID \"{channelId}\". Make sure the bot is on that server.",
	replyVoiceNoAccess: "You don't have access to that voice channel.",
	replyNotInVoice: "The bot is not currently in a voice channel. Try running the \"/voice-join\" command first.",
	replyLoreInvalidLanguage: "Invalid language code. Use a code like \"en\" or \"uk\".",
	replyLoreSnippetsUnavailable: "Lore snippets are currently unavailable.",
	replyLoreTooManyLanguages: "This server has reached the limit of {limit} lore languages.",
	replyNoPermissionAdminManageServer: "You don't have permission to use this command (Requires \"Manage Server\" or \"Administrator\" permission).",
	replyNoPermissionRoleManage: "You must be whitelisted or have the Manage Server and Manage Roles, or Administrator permission.",
	replyNoSelectedRole: "You need one of the server's selected roles to use this command.",

	// Related texts.
	replyRoleDeleted: "(deleted)",
	replyRoleNotFound: "That role was not found on this server.",
	replyRoleInvalidEveryone: "The '@everyone' role cannot be selected.",
	replyRoleInvalidManaged: "Bot and integration roles cannot be selected.",
	replyRoleInvalidDangerous: "Roles with Administrator, Manage Server or Manage Roles permissions cannot be selected.",
	replyRoleInvalidBotPermission: "Bot need the Manage Roles permission first.",
	replyRoleInvalidBotHierarchy: "That role is not below bot's highest role.",
	replyRoleInvalidUserHierarchy: "That role is not below Your highest role.",

	// Commands texts.
	replyWhitelistYes: "This command is not available to You because it might do something to You. Try using another command or try again later.",
	replyWhitelistNo: "This command is not available to You. Try using another command or try again later.",
	replyAuthorizedTesterNot: "This command is being tested. Try using another command or try again later.",

	replyRoleCreateSuccess: "Created and selected role {role}.",
	replyRoleCreateInvalidName: "The role name cannot be empty.",
	replyRoleCreateFailed: "Could not create the selected role.",

	replyRoleGiveSuccess: "Gave role {role} to {member}.",
	replyRoleGiveMemberNotFound: "That member was not found on this server.",
	replyRoleGiveNotSelected: "Role {role} is not in this server's selected roles.",
	replyRoleGiveTargetHierarchy: "You do not outrank that member.",
	replyRoleGiveAlready: "{member} already has role {role}.",
	replyRoleGiveFailed: "Could not give the role.",

	replyRoleTakeSuccess: "Took role {role} from {member}.",
	replyRoleTakeMissing: "{member} does not have role {role}.",
	replyRoleTakeFailed: "Could not take the role.",

	replyRoleAddSuccess: "Role {role} has been added to the selected roles.",
	replyRoleAddExists: "Role {role} is already selected.",
	replyRoleAddLimit: "Limit reached: no more than {limit} roles per server.",

	replyRoleRemoveSuccess: "Role {role} has been removed from the selected roles.",
	replyRoleRemoveNotFound: "Role {role} is not in the selected roles.",

	replyRoleListHeader: "Selected roles ({count}):",
	replyRoleListEmpty: "No roles are selected on this server.",

	replyLotteryKickYes: "<@{userId}>\n\nOh, it seems luck is not on Your side today. Too bad... actually, not really.\n\nYour kick is in 30 seconds. Write Your last words.",
	replyLotteryKickDm: "Hey! You were just kicked from the server, unfortunately. Here is the link to the server:\nhttps://discord.gg/{inviteCode}\n\nJoin using exactly this link to get Your roles back. It works only once and expires in 24 hours. If You join any other way, Your roles won't be restored.",
	replyLotteryKickReason: "Unfortunately, luck was not on Your side that time. Try again next time, if You're not afraid.",
	replyLotteryKickError: "<@{userId}>\n\nFailed to kick You. Try again.",
	replyLotteryKickNo: "<@{userId}>\n\nWell, Your kick isn't today... Try again, if You aren't afraid.\n\nWill You try again? After all, a kick is a win here.",
	replyLotteryKickPending: "Your kick is already pending.",

	replyLore: "Lore? Well, alright...\n\n{loreSnippet}",

	replyLoreListLanguage: "**Language: `{lang}`**",

	replyLoreCreateSuccess: "Successfully added lore snippet to '{guildId}_{lang}.js'.",
	replyLoreCreateTooLarge: "This lore file has reached the size limit ({limit} bytes). Remove some snippets before adding new ones.",
	replyLoreCreateError: "Failed to add lore snippet.",

	replyLoreRemoveSuccess: "Successfully removed lore snippet #{number}.",
	replyLoreRemoveNotFound: "Could not find a lore snippet with number #{number}.",

	replyVoiceJoinSuccess: "The bot has successfully joined: \"{channelName}\".",
	replyVoiceJoinError: "The bot failed to join the voice channel. Try again.",

	replyVoiceLeaveSuccess: "The bot has successfully left the voice channel.",
	replyVoiceLeaveError: "The bot failed to leave the voice channel. Try again.",

	replySoundboardPlayNotFound: "The sound \"{soundChoice}\" was not found in the host folder \"sounds\".",
	replySoundboardPlayPlaying: "The bot is playing the sound: \"{soundChoice}\"...",
	replySoundboardPlayError: "The bot failed to play the sound. Try again.",

	replySoundboardStopSuccess: "The bot's sound has been stopped in the voice channel.",
	replySoundboardStopError: "The bot failed to stop the sound in the voice channel. Try again.",

	replySoundboardVolumeSuccess: "The bot successfully set audio volume to {volume}%.",
	replySoundboardVolumeError: "The bot failed to set audio volume. Try again.",

	// Commands.
	descHelp: "Shows the bot commands.",
	descInfo: "Information about the lore.",
	descRoleCreate: "Create a role and add it to a server's selected roles.",
	descRoleGive: "Give a selected role to a member.",
	descRoleTake: "Take a selected role from a member.",
	descRoleAdd: "Add a role to a server's selected roles.",
	descRoleRemove: "Remove a role from server's selected roles.",
	descRoleList: "List server's selected roles.",
	descLotteryKick: "{kickChance}% chance to be kicked from the server. Good luck!",
	descLore: "Command for the lore.",
	descLoreList: "Lists lore snippets.",
	descLoreCreate: "Add a new lore snippet to a server file.",
	descLoreRemove: "Remove a specific lore snippet",
	descVoiceJoin: "Joins the selected voice channel.",
	descVoiceLeave: "Leaves the voice channel.",
	descSoundboardPlay: "Plays the selected sound in the voice channel.",
	descSoundboardStop: "Stops the sound in the voice channel.",
	descSoundboardVolume: "Adjust the playback volume of the bot.",

	// Options.
	optionRole: "The role.",
	optionRoleName: "Name of the new selected role.",
	optionMember: "The member.",
	optionVoiceChannel: "Select a voice channel.",
	optionSound: "Select a sound to play.",
	optionVolumeLevel: "Volume level from 0 to 100.",
	optionLanguageCode: "Language code (e.g.: en, uk).",
	optionSnippet: "The lore snippet text.",
	optionSnippetNumber: "The number of the snippet to remove (see /lore-list)."
}
