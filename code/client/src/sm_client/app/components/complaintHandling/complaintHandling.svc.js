// LINT_TAG 56BFA581E0345066D9EB193A69AFA629042F936D968E6E5B7E95D5D64A8FBECA
'use strict';

class ComplaintHandlingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getChTypeList( request ).then( result => result.data );
    }

    reverseCh ( params ) {
        return this.dataService.reverseCh( params ).then( result => result.data );
    }

    getChSubscriptionList ( params ) {
        return this.dataService.getChSubscriptionList( params ).then( result => result.data );
    }

    updateChSubscriptionRelation ( params ) {
        return this.dataService.updateChSubscriptionRelation( params ).then( result => result.data );
    }

    saveChSubscriptionRelation ( params ) {
        return this.dataService.saveChSubscriptionRelation( params ).then( result => result.data );
    }

    deleteChSubscriptionRelation ( params ) {
        return this.dataService.deleteChSubscriptionRelation( params ).then( result => result.data );
    }

    getChKeyData ( params ) {
        return this.dataService.getChKeyData ( params ).then( result => result.data  );
    }

    updateChKeyData ( params ) {
        return this.dataService.updateChKeyData ( params ).then( result => result.data  );
    }

    getSubscriptionIdentifierList(params) {
        return this.dataService.getSubscriptionIdentsForCodeMaintenance(params).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    getChTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'chType',
                "caption":   lang.CH_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CH_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getChSubscriptionGridColumns ( lang, self) {
        let columns = [
            {
                "alignment":        'center',
                "dataField":        'loginId',
                "caption":          lang.LOGIN_ID,
                "editCellTemplate": function(cellElement, cellInfo) {
                    $("<div class='cell-findform-editbox'>")
                        .dxTextBox({
                            "value":          cellInfo.data.loginId,
                            "onValueChanged": function(e) {
                                cellInfo.setValue(e.value);
                                self.dataChangedInGrid();
                                cellInfo.data.isEdited = "T";
                            },
                            "readOnly": self.domain.getPwadmin().allowSubscribeOwnLogin == 'T'
                        })
                        .appendTo(cellElement);
                    if (self.domain.getPwadmin().allowSubscribeOwnLogin != 'T') {
                        cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openLoginIdFindForm(${cellInfo.rowIndex})"></i>`)(self.chscope));
                    }
                },
                "width": "213px"
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":     'center',
                "dataField":     'dateModified',
                "caption":       lang.DATE_REVISED,
                "allowEditing":  false,
                "cssClass":      'readonly',
                "customizeText": e => e.value ? this.dateToFrmtDate(e.value) : ''
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getKeyDataGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            }
        ];
        return columns;
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate ( dateObj ) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            let frmtDate = ( month + '/' + day + '/' + year );
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ComplaintHandlingService( dataService );
    }
}

ComplaintHandlingService.factory.$inject = [ 'dataService' ];
export default ComplaintHandlingService;
