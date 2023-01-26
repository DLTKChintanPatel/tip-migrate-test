import { DocumentFamilyNodeView } from '../dto/documentFamilyNodeView.model';
export interface DocumentFamilyNodeView {
    description?: string;
    className?: string;
    children?: DocumentFamilyNodeView[];
}