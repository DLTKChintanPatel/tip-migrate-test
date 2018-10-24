// LINT_TAG D1326C7D551D437DAC56ED7292B74E2D214403DBC1E0A3AFFF666E4DC80E40B1
'use strict';
import template from './ncLoginIdRelation.html!text';
import controller from './ncLoginIdRelation.controller';

let ncLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncLoginIdRelationComponent;
