export type TipQaUiElement = {
    id?: number | string;
    elementType?: string;
    isVisible?: boolean;
    displayLabelID?: string;
    label?: string;
    drawRedBorder?: boolean;
    isReadOnly?: boolean;
    isLockIconVisible?: boolean;
    isRequiredIconVisible?: boolean;
    isLookupIconVisible?: boolean;
    isNullIconVisible?: boolean;
    isValidationIconVisible?: boolean;
    ngClickEventName?: string;
    ngClickEvent?: (param1?: any, param2?: any) => void;
    ngEnterEventName?: string;
    ngEnterEvent?: (id?: string) => void;   
}