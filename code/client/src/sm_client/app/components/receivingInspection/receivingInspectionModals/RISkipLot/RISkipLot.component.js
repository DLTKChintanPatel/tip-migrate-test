// LINT_TAG 4CE88C71EC600E26CECE668D1373D5D37AA53D759F4225E6610CDADFA544B149
'use strict';
import template from './RISkipLot.html!text';
import controller from './RISkipLot.controller';

let RISkipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			okfunction: '@',
		},
		bindToController: true
	};
};

export default RISkipLotComponent;