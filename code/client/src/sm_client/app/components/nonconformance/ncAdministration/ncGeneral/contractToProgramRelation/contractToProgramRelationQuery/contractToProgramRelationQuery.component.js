// LINT_TAG FD217080100BBE23734B4849950D27166742AF9984624664B06D3CFAED7C6063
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