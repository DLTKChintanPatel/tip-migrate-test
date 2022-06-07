export interface FactoryCodeListRequestDTO {
    factoryCode?: string;
    factoryDesc?: string;
    RStatus?: string;
    appliesToAm?: string;
    appliesToIp?: string;
    appliesToRi?: string;
    appliesToNc?: string;
    appliesToCa?: string;
    appliesToDm?: string;
    businessUnit?: string;
    queryLbu?: boolean;
}