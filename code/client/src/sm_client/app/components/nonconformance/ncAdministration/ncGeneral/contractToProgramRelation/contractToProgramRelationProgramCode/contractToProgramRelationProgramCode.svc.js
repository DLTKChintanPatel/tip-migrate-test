// LINT_TAG B8ECB90A5CA9D2877A1AB1824B1E436DAC41CF9756B9478A485BECFA00F9EB06
'use strict';
import $log from 'hlog';

class contractToProgramRelationProgramCodeService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData, self) {
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'programCode',
                "caption":       lang.PROGRAM_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
                "cssClass":      ( self.domain && self.domain.screenIsViewOnly ) ? 'readonly' : '',
                "allowEditing":  ( self.domain && self.domain.screenIsViewOnly ) ? 'readonly' : ''
            },
            {
                "alignment":    'center',
                "dataField":    'programDesc' ? 'programDesc' : null,
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new contractToProgramRelationProgramCodeService(dataService);
    }
}

contractToProgramRelationProgramCodeService.factory.$inject = [ 'dataService' ];
export default contractToProgramRelationProgramCodeService;