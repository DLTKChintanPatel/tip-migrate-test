// LINT_TAG 1054BDD3F59F6D9932AB99C4DCF0AB91F7ACF2B9E5840EA024F5A05A4884D2CF
'use strict';

import template from './contractToLocationRelationList.html!text';
import controller from './contractToLocationRelationList.controller';

let contractToLocationRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToLocationRelationListComponent;