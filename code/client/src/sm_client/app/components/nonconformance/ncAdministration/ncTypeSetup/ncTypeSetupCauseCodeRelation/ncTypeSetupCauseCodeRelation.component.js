// LINT_TAG 490AB69661365835D58D22D71F0BE136E4953B273E525D04FB9C7831BC337555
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