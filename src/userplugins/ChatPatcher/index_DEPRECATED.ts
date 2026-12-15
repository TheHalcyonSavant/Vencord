import definePlugin from "@utils/types";
import { Message, MessageCreate, MessageType, NonEmptyDigits } from "./message-types";

interface ContentMaster {
    content: Message;
    groupId: NonEmptyDigits;
    type: MessageType;
}

interface MessageGroup {
    canUncollapse: boolean;
    channel: {
        defaultAutoArchiveDuration: number;
        guild_id: NonEmptyDigits;
        id: NonEmptyDigits;
        lastMessageId: NonEmptyDigits;
        name: string;
        parent_id: NonEmptyDigits;
        permissionOverwrites_: {
            [key: string]: {
                allow: BigInt;
                deny: BigInt;
                id: NonEmptyDigits;
                type: number;
            };
        };
        topic_: string;
    };
    collapsedReason: () => unknown;
    compact: boolean;
    messages: {
        content: ContentMaster[];
        key: string;
        type: MessageType;
    };
    unreadId: NonEmptyDigits;
}

export default definePlugin({
    name: "ChatPatcher",
    description: "Patch the Message Center",
    authors: [{ name: "thehalcyonsavant", id: 0n }],

    patches: [
        {
            find: ".__invalid_blocked,",
            replacement: [
                {
                    match: /let{messages:\i,[^}]*?collapsedReason[^}]*}/,
                    replace: "$self.changeMessageObject(arguments[0]);$&"
                },
            ]
        },
        {
            find: '"MessageStore"',
            replacement: [
                {
                    match: /(?<=MESSAGE_CREATE:function\((\i)\){)/,
                    replace: (_, props) => `if($self.shouldIgnoreMessage(${props}))return;`
                }
            ]
        },
    ],

    changeMessageObject(thread: MessageGroup) {
        try {
            if (!thread || !thread.messages || !Array.isArray(thread.messages.content)) {
                // TODO: connect this.logger missing types
                this.logger.warn("weird MessageGroup (this should never happen)", thread);
                return;
            }

            // not working
            // obj.compact = false;

            this.logger.info("messages(MessageGroup) changeMessageObject", thread.messages.type, thread.messages.content.filter(c => c.content).map(c => c.content.content), thread);
        } catch (e) {
            this.logger.error("changeMessageObject", e);
        }
    },

    shouldIgnoreMessage(props: MessageCreate) {
        try {
            if (!props || !props.message || (!props.message.content && !props.message.attachments)) {
                this.logger.warn("weird MESSAGE_CREATE (this should never happen)", props);
                return false;
            }

            if (props.message.content) {
                this.logger.info("MESSAGE_CREATE", props.message.content, props);
            } else if (props.message.attachments) {
                this.logger.info("MESSAGE_CREATE gif", props.message.attachments[0], props);
            }
            return false;
        } catch (e) {
            this.logger.error("MESSAGE_CREATE", e);
            return false;
        }
    },
});
