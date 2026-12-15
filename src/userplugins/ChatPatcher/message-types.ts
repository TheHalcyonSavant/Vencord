/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

type OnlyDigits<S extends string> =
    S extends `${infer F}${infer R}` ? (F extends Digit ? OnlyDigits<R> : never) : S; // empty remainder is fine

export type NonEmptyDigits<S extends string = string> =
    S extends `${Digit}${string}` ? OnlyDigits<S> : never;

type Subset<T, U extends T> = U;

export type MessageType = "MESSAGE" | "MESSAGE_CREATE" | "MESSAGE_GROUP_BLOCKED" | "MESSAGE_GROUP_IGNORED";

type MediaType = "image/png" | "image/jpeg" | "image/gif" | "image/webp" | "video/mp4" | "video/webm" | "audio/mpeg" | "audio/ogg" | "audio/wav";

interface Image {
    id: NonEmptyDigits;
    filename: string;
    content_type: MediaType;
    size: number;
    url: string;
    proxy_url: string;
    height: number | null;
    width: number | null;
}

export interface Message {
    activity: unknown | null;
    attachments: Image[];
    author: {
        id: string;
        username: string;
        verified: boolean;
    }[];
    blocked: boolean;
    bot: boolean;
    channel_id: NonEmptyDigits;
    components: unknown[];
    content: string;
    edited_timestamp: Date | null;
    embeds: {
        image: Image;
        thumbnail: Image[];
        flags: number;
        id: NonEmptyDigits;
        ignored: boolean;
        interaction: unknown | null;
        isUnsupported: boolean;
        mediaMention: unknown | null;
        member: {
            avatar: unknown | null;
            banner: unknown | null;
            communication_disabled_until: unknown | null;
            joined_at: string; // ISO string
            mute: boolean;
            pending: boolean;
            roles: unknown[];
        };
        mentionChannels: unknown[];
        mentionsEveryone: boolean;
        nonce: string;
        pinned: boolean;
        reactions: unknown[];
        state: "SENT" | "DELIVERED" | "READ";
        stickerItems: unknown[];
        timestamp: Date;
        type: number;
    };
    id: unknown; // test if this exist and its type
}

export interface MessageCreate {
    channelId: NonEmptyDigits;
    guildId: NonEmptyDigits;
    isPushNotification: boolean;
    message: Message;
    optimistic: boolean;
    type: Subset<MessageType, 'MESSAGE_CREATE'>;
}

export interface LoadMessagesSuccess {
    before: NonEmptyDigits;
    channelId: NonEmptyDigits;
    forICYMI: unknown;
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    isAfter: boolean;
    isBefore: boolean;
    isStale: boolean;
    limit: number;
    messages: Message[];
    requestStartTime: number;
    truncate: boolean;
    type: "LOAD_MESSAGES_SUCCESS";
}
