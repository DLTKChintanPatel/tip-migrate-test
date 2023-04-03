import { GSampleLetters } from '../domain/gSampleLetters.model';
export interface GSampleLettersDTO extends GSampleLetters {
    revisedBy?: string;
    dateRevised?: string;
}