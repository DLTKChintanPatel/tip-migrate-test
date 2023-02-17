import { GItemMasterRelSegment } from '../domain/gItemMasterRelSegment.model';
export interface ItemMasterRelSegmentDTO extends GItemMasterRelSegment {
    label?: string;
    elementType?: string;
    segmentStyle?: string;
    segmentStyleFormData?: string;
    segmentStyleHours?: string;
    segmentStyleUse?: string;
}