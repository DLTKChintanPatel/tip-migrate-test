// LINT_TAG F1F4630303BAEE4F0126A9280985A03E57964CBF2F561B036D197AAFE3F683B0
'use strict';

import template from './programToProjectRelationQuery.html!text';
import controller from './programToProjectRelationQuery.controller';

let programToProjectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationQueryComponent;