// LINT_TAG 5C082367C499BF1177B1DB1FF1953B4E6853DABA4D3A453EDEF210DBAB2CC72A
'use strict';
import template from './amLoginIdRelation.html!text';
import controller from './amLoginIdRelation.controller';

let amLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amLoginIdRelationComponent;
