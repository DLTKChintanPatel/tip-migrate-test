import { TipAttachmentModuleType, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../../utils/dxUtils/dxHtmlUtils';

export class FindFormTextAttachmentUtils {
    constructor() {

    }

    static getDefaultFindFormTextEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        return editorConfig;
    }

    static getDefaultFindFormAttachmentSettings(moduleType: TipAttachmentModuleType, userData: any) {
        let attachmentSettings : TipAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          moduleType,
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        return this.setupAttachBars(attachmentSettings, userData);
    }

    static setupAttachBars(settings: TipAttachmentSettings, userData: any, ) {
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        if (!settings.businessUnit) {
            settings.businessUnit = userData.businessUnit;
        }
        return settings;
    }

}