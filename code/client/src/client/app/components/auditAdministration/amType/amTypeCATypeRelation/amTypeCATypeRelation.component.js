// LINT_TAG 4B8E907DD03B076078D84840EC44FFA0FA569E06F158E5959E4C3E09DDEE7348
'use strict';
import template from './amTypeCATypeRelation.html!text';
import controller from './amTypeCATypeRelation.controller';
import './amTypeCATypeRelation.css!';

let amTypeCATypeRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCATypeRelationComponent;
