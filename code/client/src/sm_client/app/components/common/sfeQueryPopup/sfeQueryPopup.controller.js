'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class SFEQueryPopupController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'sfeQueryPopup';
        this.dataService = dataService
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        let newc = { "id": "",
                     "name": this.lang.COLUMN_ELEMENT,
                     "group": "",
                     "opGroup": ""
                   };

        this.colsrcTI = {};
        this.columnsTI = [];
        this.columnsTI.push(newc);
        this.colsrcTI.columns = this.columnsTI;
        this.opsTI = new Map(); // group name, then array of operations for that group
        this.opsrcTI = {};
        this.valsrcTI = {};
        
        this.colsrcWO = {};
        this.columnsWO = [];
        this.columnsWO.push(newc);
        this.colsrcWO.columns = this.columnsWO;
        this.opsWO = new Map(); // group name, then array of operations for that group
        this.opsrcWO = {};
        this.valsrcWO = {};

        this.queryView = [];
        this.bindCounter = 0;
        this.counter = 1;

        this.queryType = "SFE_WO";

        this.colsrc = this.colsrcWO;
        this.ops = this.opsWO; // group name, then array of operations for that group
        this.opsrc = this.opsrcWO;
        this.valsrc = this.valsrcWO;
        
        this.getSetup();
    }

    getSetup() {
        $log.info("getSetup: " + "SFE_WO");
        this.dataService.getSFQuerySetup().then(data => {
            $log.info('querySetup Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            } else {
                this.setupWO = data.woSetup;
                this.setupTI = data.tiSetup;
                
                for ( var item of this.setupWO.fields ) {
                    var newc = { "id": item.id,
                             "name": this.lang[item.displayKey],
                             "group": this.lang[item.groupingKey],
                             "opGroup": item.qOpGroupName
                            };
                    this.colsrcWO.columns.push(newc);
                }
                
                for ( var item2 of this.setupWO.operations ) {
                    var newo = { "id": item2.id,
                             "name": item2.displayKey,
                             "opGroup": item2.qOpGroupName,
                             "valAllowed": item2.valueAllowed,
                             "valType": item2.valueType
                            };
                    if ( this.opsWO.get(item2.qOpGroupName) ) {
                        this.opsWO.get(item2.qOpGroupName).push(newo);
                    } else {
                        this.opsWO.set(item2.qOpGroupName, [newo]);
                    }
                    // push selection choices into valsrc
                    if ( item2.choices ) {
                        let myOptName = "op" + item2.id;
                        let choices = [];
                        for ( var choice of item2.choices ) {
                            var newSelect = {
                                "id": choice.id
                            }
                            if ( choice.name && choice.name.length > 0 ) {
                                newSelect.name = this.lang[choice.name];
                            } else {
                                newSelect.name = choice.id;
                            }
                            choices.push(newSelect);
                        }
                        this.valsrcWO[myOptName] = choices;
                    }
                }
                //push the maps into opsrc
                let this_ = this;
                this.ops.forEach(function(val, key, map){
                    let name = "op" + key;
                    this_.opsrcWO[name] = val;
                });
         
                
                for ( var item of this.setupTI.fields ) {
                    var newc = { "id": item.id,
                             "name": this.lang[item.displayKey],
                             "group": this.lang[item.groupingKey],
                             "opGroup": item.qOpGroupName
                            };
                    this.colsrcTI.columns.push(newc);
                }
                
                for ( var item2 of this.setupTI.operations ) {
                    var newo = { "id": item2.id,
                             "name": item2.displayKey,
                             "opGroup": item2.qOpGroupName,
                             "valAllowed": item2.valueAllowed,
                             "valType": item2.valueType
                            };
                    if ( this.opsTI.get(item2.qOpGroupName) ) {
                        this.opsTI.get(item2.qOpGroupName).push(newo);
                    } else {
                        this.opsTI.set(item2.qOpGroupName, [newo]);
                    }
                    // push selection choices into valsrc
                    if ( item2.choices ) {
                        let myOptName = "op" + item2.id;
                        let choices = [];
                        for ( var choice of item2.choices ) {
                            var newSelect = {
                                "id": choice.id
                            }
                            if ( choice.name && choice.name.length > 0 ) {
                                newSelect.name = this.lang[choice.name];
                            } else {
                                newSelect.name = choice.id;
                            }
                            choices.push(newSelect);
                        }
                        this.valsrcTI[myOptName] = choices;
                    }
                }
                //push the maps into opsrc
                let this_ = this;
                this.ops.forEach(function(val, key, map){
                    let name = "op" + key;
                    this_.opsrcTI[name] = val;
                });
                if ( this.internalUser ) {
                    this.getUserSavedQueries();
                } else {
                    this.getBlankQuery();
                }
                // run the default
                // if ( parentScope.autoLoad ) {
                //     if ( parentScope.useDefault ) {
                //         this.waitForDefaultQuery(this.$timeout, 1);
                //     } else {
                //         this.applyQuery();
                //     }
                // }
            } 
        });
    }

    getBlankQuery() {
        let query = {
            "id": -1,
            "name" : "blank",
            "isDefault": false
        };
        query.conditions = [];
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    changeQueryType() {
        let qt = ( this.queryType === "SFE_WO" ? "WOQuery" : "TIQuery" );
        parentScope.domain.setQueryType(qt);
        if ( this.queryType === "SFE_WO" ) {
            this.colsrc = this.colsrcWO;
            this.ops = this.opsWO; // group name, then array of operations for that group
            this.opsrc = this.opsrcWO;
            this.valsrc = this.valsrcWO;
        } else {
            this.colsrc = this.colsrcTI;
            this.ops = this.opsTI; // group name, then array of operations for that group
            this.opsrc = this.opsrcTI;
            this.valsrc = this.valsrcTI;
        }
    }

    onColumnChange(bindValue,id) {
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onColumnChange.oid = " + oid);
        let field = this.getColumnById(oid);
        let ogName = field.opGroup;
        $log.info("ogName: " + ogName);
        this.lookUpUIElementById[id+1].dropdownselection = "op" + ogName;
        let valField = this.lookUpUIElementById[id+2];
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";
    }

    addCondition() {
        var self = this;
        $log.info('addCondition:counter: ', this.counter);
        this.bindCounter++;
        let columnField = {
            id: this.counter++,
            elementType: "dropdownOper",
            isRequired: true,
            isVisible: true,
            isReadOnly: false,
            dataSourceName: "colsrc",
            dataSource: this.colsrc,
            dropdownselection: "columns",
            bindValue: "column" + this.bindCounter,
            width: 'col-xs-12 col-sm-6 col-md-3 col-sm-2',
            ngChangeEventName: "onColumnChange"    
        };
        columnField.ngChangeEvent = (bindValue, id) => { self.onColumnChange(bindValue, id) };
        this.queryView.push(columnField);
        
        let operationField = {
            id: this.counter++,
            elementType: "dropdownOper",
            isRequired: true,
            isVisible: true,
            isReadOnly: false,
            dataSourceName: "opsrc",
            dataSource: this.opsrc,
            dropdownselection: "",
            bindValue: "operation" + this.bindCounter,
            width: 'col-xs-12 col-sm-6 col-md-4 col-sm-2',
            ngChangeEventName: "onOperationChange"
        };
        operationField.ngChangeEvent = (bindValue, id) => { self.onOperationChange(bindValue, id) };
        this.queryView.push(operationField);
        
        let criteriaField = {
            id: this.counter++,
            elementType: "QBinput",
            isVisible: true,
            isReadOnly: false,
            isRequired: false,
            drawRedBorder: false,
            dataSourceName: "valsrc",
            dataSource: this.valsrc,
            bindValue: "criteria" + this.bindCounter,
            displayLabelID: "BLANK",
            width: 'col-xs-12 col-sm-6 col-md-5 col-sm-2',
            ngClickEventName: "deleteCondition"                
        };
        criteriaField.ngClickEvent = (id) => { self.deleteCondition(id) };
        this.queryView.push(criteriaField);
       
    //    this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    //let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([this.queryView]);
        $log.info('addCondition:counter: ', this.counter);
    }

    cancelQuery() {
        angular.element("#queryPopupModal").modal("hide");
    }

    clearFilters() {
        $log.info("clear");
        try {
            while(this.queryView.length)
                this.deleteCondition(this.queryView[2].id);
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
    }

    applyQuery() {
        $log.info("applyQuery");
        if( this.validateQueryBuilderRequiredFields() ) {
            var params = { "queryType": this.queryType };
            $log.info("applyQuery: " + params);
            var crit = this.captureConditions(); 
            let q = {
                "conditions" : crit
            }
            //Add other modules with Active status here &&
            params.conditions = JSON.stringify(q);
            this.loadData(params);
        }
    }

    loadData(params) {
        $log.info("loadData called");
        parentScope.loadFunction.call(parentScope, params);
    }

    validateQueryBuilderRequiredFields() {
        $log.info("validateQueryBuilderRequiredFields");
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        $log.info("validate dateRegExp: " + dateRegExp);
        try {   
            
            let queryConditions = this.captureConditions();
            let columnValue;
            let operationValue;
            let criteriaValue;
            $log.info("queryConditions.length: " + queryConditions.length);
            validate:
            for (let i = 0; i < queryConditions.length; i++) {

                columnValue = queryConditions[i].columnValue;
                $log.info("columnValue: " + columnValue);
                operationValue = queryConditions[i].operationValue;
                $log.info("operationValue: " + operationValue);
                criteriaValue = queryConditions[i].criteriaValue;
                $log.info("criteriaValue: " + criteriaValue);

                if ( !columnValue ) {
                    isValid = false;
                    break validate;
                }
                if ( !operationValue ) {
                    isValid = false;
                    break validate;
                }
                let operation = this.getOpById(operationValue);
                if ( operation.valAllowed == "T" ) {
                    if ( !criteriaValue || criteriaValue.length == 0 ) {
                        isValid = false;
                        break validate;
                    }
                    switch ( operation.valType ) {
                        case "doublenumber":
                            if ( !criteriaValue[0] || !criteriaValue[1] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( !(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0])) ) {
                                isValid = false;
                                break validate;
                            }
                            if ( !(typeof criteriaValue[1] === 'number' && isFinite(criteriaValue[1])) ) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "doubledate":
                            if ( !criteriaValue[0] || !criteriaValue[1] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( (typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) &&
                                    (typeof criteriaValue[1] === 'string' || criteriaValue[1] instanceof String) ) {
                                if ( !dateRegExp.test(criteriaValue[0]) || !dateRegExp.test(criteriaValue[1]) ) {
                                    isValid = false;
                                    break validate;
                                }
                            } else {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "number":
                            if ( !criteriaValue[0] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( !(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0])) ) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "date":
                            if ( !criteriaValue[0] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( (typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) ) {
                                if ( !dateRegExp.test(criteriaValue[0]) ) {
                                    isValid = false;
                                    break validate;
                                }
                            } else {
                                isValid = false;
                                break validate;
                            }
                            break;
                        default:
                            // covers "text", "listtext", "choice", and "choicemulti"
                            if ( !criteriaValue[0] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( criteriaValue[0] == null ) {
                                isValid = false;
                                break validate;
                            }
                            for ( let i = 0; i < criteriaValue.length; i++ ) {
                                if ( !(typeof criteriaValue[i] === 'string' || criteriaValue[i] instanceof String) ) {
                                    isValid = false;
                                    break validate;
                                }
                            }
                            break;
                    }                    
                }
            } //for each condition

        }   catch (e) {
            $log.info("catch block");
            isValid = false;
        }
        
        if(!isValid){
            try {
                this.drawRedBorders();    
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }
        return isValid;    
    }
    
}

export function openSFEQueryPopup(pageScope) {
    $log.info("openSFEQueryPopup");
    parentScope = pageScope;
    angular.element("#queryPopupModal").modal("show");
}

export default SFEQueryPopupController;