import { BaseDTO } from '../dto/baseDTO.model';
export interface Common5WhyPopupResponseDTO extends BaseDTO {
    businessUnit?: string;
    module5WhyPopupPk?: number;
    moduleType?: string;
    letter?: string;
    modulesn?: number;
    letterOrd?: number;
    dateModified?: string;
    rstatus?: string;
    revision?: number;
    whoModified?: string;
    rootCauseMtsn?: number;
    why1Mtsn?: number;
    why2Mtsn?: number;
    why3Mtsn?: number;
    why4Mtsn?: number;
    why5Mtsn?: number;

    fiveWhyText1?: string;
    fiveWhyText2?: string;
    fiveWhyText3?: string;
    fiveWhyText4?: string;
    fiveWhyText5?: string;
    rootCauseText?: string;

    fiveWhyText1Revised?: boolean;
    fiveWhyText2Revised?: boolean;
    fiveWhyText3Revised?: boolean;
    fiveWhyText4Revised?: boolean;
    fiveWhyText5Revised?: boolean;
    rootCauseTextRevised?: boolean;
}