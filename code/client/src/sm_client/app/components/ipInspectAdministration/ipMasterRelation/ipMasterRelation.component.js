// LINT_TAG 8BD74224A0FF6131DFF4F1856BE7FB6A1E87F3CF68216004861460ED3A1F8319
'use strict';
import template from './ipMasterRelation.html-modified.js';
import controller from './ipMasterRelationState.controller';

let ipMasterRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipMasterRelationComponent;