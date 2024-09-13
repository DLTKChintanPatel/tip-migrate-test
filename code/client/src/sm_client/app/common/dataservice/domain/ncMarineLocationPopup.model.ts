import { DomainBase } from '../domain/domainBase.model';
export interface NcMarineLocationPopup extends DomainBase {
    ncLocationPopupPk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    ncLetterOrd?: number;
    businessUnit?: string;
    frameDimension?: string;
    aftForwardFrame?: string;
    frameNumber?: string;
    longitudinal?: string;
    longitudinalDimension?: string;
    portCentStarbFrame?: string;
    deckDimension?: string;
    aboveBelowDeckLevel?: string;
    deckLevel?: string;
    compartment1?: string;
    compartment2?: string;
    compartment3?: string;
    compartment4?: string;
    compartment5?: string;
    compartment6?: string;
    locationCommentMtsn?: number;
    module?: string;
    whoModified?: string;
    dateModified?: Date;
}