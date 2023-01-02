import { CaBaseDTO } from '../dto/caBaseDTO.model';
import { CalineDDTO } from '../dto/calineDDTO.model';
import { CalineCls } from '../domain/calineCls.model';
import { Correct } from '../domain/correct.model';
export interface CalineDListDTO extends CaBaseDTO {
    caLineDList?: CalineDDTO[];
    caLineCls?: CalineCls[];
    correct?: Correct;
    riskInitiated?: boolean;
    currentLetter?: string;
    userAcceptedAllWarnings?: boolean;
}