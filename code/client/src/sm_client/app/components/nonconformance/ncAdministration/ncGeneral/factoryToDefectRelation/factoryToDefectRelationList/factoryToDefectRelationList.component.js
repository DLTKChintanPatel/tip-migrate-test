// LINT_TAG 6F1BC99428BC3BEDAC30341ADA1A95BCADDFC0DBB651EC6F17FBC29494C4D489
'use strict';

import template from './factoryToDefectRelationList.html!text';
import controller from './factoryToDefectRelationList.controller';

let factoryToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationListComponent;