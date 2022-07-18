

export interface TCMInventoryStatusDTO {
    tcmInvStatPk?: number;
    title?: string;
    desc?: string;
    businessUnit?: string;
    status?: string;
    revisedBy?: string;
    revisedAt?: Date;
    preventCheckIn?: string;
    preventCheckOut?: string;
    preReleaseState?: string;
    defaultForNew?: string;
    inActive?: string;
    active?: string;
    dfltOpnCntnrTransVal?: string;
    alwTransAllocLabWorkOnly?: string;
    defaultForTraceConfig?: string;
    reactiveWhenDuplicate?: string;
}