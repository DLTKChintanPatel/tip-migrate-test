// LINT_TAG 1165EFC217A51B0CE3246D5455D3D0EEB62269D75C3CDCB32549DB024657C54C
'use strict';
import template from './caTypeRelations.html!text';
import controller from './caTypeRelations.controller';

let caTypeRelationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelationsComponent;