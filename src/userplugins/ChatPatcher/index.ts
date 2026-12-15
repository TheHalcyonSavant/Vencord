/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Logger } from "@utils/Logger";
import definePlugin from "@utils/types";

import { ChannelMessages } from "@vencord/discord-types";

import { MessageCreate } from "./message-types";

const logger = new Logger("ChatPatcher");

export default definePlugin({
    name: "ChatPatcher",
    description: "Patch the Message Center",
    authors: [{ name: "thehalcyonsavant", id: 0n }],

    start() {
        // init internal state here
    },

    stop() {
        logger.error("ChatPatcher stopped");
    },

    // Docs: https://docs.betterdiscord.app/discord/modules/flux-events
    flux: {
        MESSAGE_CREATE(payload: MessageCreate) {
            if (payload.optimistic) return;

            const msg = payload.message;

            logger.info("[CREATE]", msg.id, msg.content, msg);
            // scan attachments / embeds here
        },

        BACKGROUND_SYNC: () => { },
        BACKGROUND_SYNC_CHANNEL_MESSAGES: () => { },


        // Fires when history is loaded (scrolling up / loading older messages)
        LOAD_MESSAGES_SUCCESS(payload: ChannelMessages) {
            logger.info('[LOAD]', payload);
            // console.log(
            //     `[LOAD] ${payload.messages.length} messages in ${payload.channelId}`
            // );
            // for (const msg of payload.messages) {
            //     // process historical messages here
            //     console.log("  historical:", msg.id, msg.content);
            // }
        },
    },
});
