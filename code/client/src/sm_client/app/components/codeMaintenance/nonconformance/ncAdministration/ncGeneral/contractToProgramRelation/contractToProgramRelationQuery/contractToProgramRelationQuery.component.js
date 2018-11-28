// LINT_TAG ACDE17CE1A77BC17C675D2E0BBB9008AFBCEF15EA6190849D6216E1FEB9D1AAB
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