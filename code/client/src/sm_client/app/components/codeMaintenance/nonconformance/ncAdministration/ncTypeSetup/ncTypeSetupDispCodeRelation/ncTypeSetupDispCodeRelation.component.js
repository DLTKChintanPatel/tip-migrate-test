// LINT_TAG 8D8A94D791FE49E58EF9413D2CFA8731F3B863BE7160CB11F85BE8FFE354275F
'use strict';

import template from './ncTypeSetupDispCodeRelation.html!text';
import controller from './ncTypeSetupDispCodeRelation.controller';

let ncTypeSetupDispCodeRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupDispCodeRelationComponent;