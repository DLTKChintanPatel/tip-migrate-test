import { BaseDTO } from '../dto/baseDTO.model';
import { DocumentFamilyTreeView } from '../dto/documentFamilyTreeView.model';
import { DocumentFamilyNodeView } from '../dto/documentFamilyNodeView.model';
export interface DocumentFamilyViewResponseDTO extends BaseDTO {
    documentFamilyTreeView?: DocumentFamilyTreeView[];
    documentFamilyNodeView?: DocumentFamilyNodeView;
    documentFamilyNodeViewList?: DocumentFamilyNodeView[];
    parentDmDocRevList?: String[];
}