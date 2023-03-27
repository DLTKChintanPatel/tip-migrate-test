import { SnEventSegmentRel } from '../domain/snEventSegmentRel.model';
export interface EventSegmentRelDTO extends SnEventSegmentRel {
    label?: string;
    elementType?: string;
    segmentStyle?: string;
    segmentStyleFormData?: string;
    segmentStyleHours?: string;
    segmentStyleUse?: string;
}