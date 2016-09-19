'use strict';
import $log from 'hlog';

class GridController{
	constructor($stateParams, $state, $q,$scope){
		this.name = 'grid';
        this.gridDefaultConfig = null;
	}

    getGridDefaultConfig(){
        this.gridDefaultConfig = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,           
            selection: { 
                mode: 'single' 
            },
            paging: {
                pageSize: 10
            },
            wordWrapEnabled: true
        };
        return this.gridDefaultConfig;
    }
}

export default GridController;
