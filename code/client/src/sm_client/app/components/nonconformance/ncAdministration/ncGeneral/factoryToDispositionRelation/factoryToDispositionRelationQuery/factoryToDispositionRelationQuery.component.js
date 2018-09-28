// LINT_TAG E4AF78F66810400BE45E8ECF2D9B8F36C683FE3DF87D72D79714ED0A355D58E2
'use strict';

import template from './factoryToDispositionRelationQuery.html!text';
import controller from './factoryToDispositionRelationQuery.controller';

let factoryToDispositionRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationQueryComponent;