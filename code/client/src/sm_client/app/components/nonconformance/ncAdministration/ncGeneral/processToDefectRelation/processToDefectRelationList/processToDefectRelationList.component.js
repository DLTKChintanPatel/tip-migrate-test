// LINT_TAG E1437C8FC1372518D3AA61F277DFFE56262DA1A75F57A3F48C0C46FF20CDFBBB
'use strict';

import template from './processToDefectRelationList.html!text';
import controller from './processToDefectRelationList.controller';

let processToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationListComponent;