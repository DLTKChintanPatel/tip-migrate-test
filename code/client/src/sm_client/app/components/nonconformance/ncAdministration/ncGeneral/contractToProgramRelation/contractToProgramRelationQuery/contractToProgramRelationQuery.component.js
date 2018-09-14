// LINT_TAG D0308430424EC07B21AA279212ADBB383CA35993D94BD3E2FC82D6F5604E444B
'use strict';

import template from './contractToProgramRelationQuery.html!text';
import controller from './contractToProgramRelationQuery.controller';

let contractToProgramRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationQueryComponent;