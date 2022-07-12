export type TipQueryBuilderModuleType = "RI" | "G" | "AC" | "AM" | "CA" | "CH" | "DM" | "GT" | "IP" | "NC" | "SN" | "SPC" | "SR" | "TM" | "TCM" | "APQ" | "FME" | string;

export type QueryBuilderElement = {
    queryType: TipQueryBuilderModuleType;
    accessName?: string;
    useDefault?: boolean;
    autoLoad?: boolean;
    addCol?: Map<string, QueryBuilderField>;
    disableQuickFind?: boolean;
    qfQuery?: any;
    loadFunction: (params?: any, qSource?: string) => void;
    clearFunction: () => void;
    barCodeHandleMethod: () => void;
}

export type QueryBuilderField = {
    display?: boolean;
    label?: string;
    val?: boolean | string;
    [key: string]: any;
} 
