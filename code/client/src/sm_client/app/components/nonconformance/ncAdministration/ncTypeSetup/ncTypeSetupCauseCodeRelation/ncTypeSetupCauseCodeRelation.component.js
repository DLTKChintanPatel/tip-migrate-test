// LINT_TAG 15299D495DBF6F87F9BC89FFA4056D876657F5505C799CD0C8504C31F1A38366
'use strict';

import template from './ncTypeSetupCauseCodeRelation.html!text';
import controller from './ncTypeSetupCauseCodeRelation.controller';

let ncTypeSetupCauseCodeRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCauseCodeRelationComponent;