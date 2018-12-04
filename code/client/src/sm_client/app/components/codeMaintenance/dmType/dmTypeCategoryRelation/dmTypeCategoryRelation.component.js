// LINT_TAG 290AB6AD7649E10D405A0F83C81FFD2AEA35241BA348DA8ED8C4250C0D74F9C8
'use strict';

import template from './dmTypeCategoryRelation.html!text';
import controller from './dmTypeCategoryRelation.controller';

let dmTypeCategoryRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeCategoryRelationComponent;