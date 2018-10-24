// LINT_TAG B6DC885ACDA3A790F9BC2FC242B14D2A8998854B8CA91FF279835458776774B
'use strict';
import template from './shipments.html!text';
import controller from './shipments.controller';

let shipmentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default shipmentsComponent;