// LINT_TAG 514FE2DD2073CC419171876A9B6019A3C2D77111CA6562E1BDCE4D588B99401D
'use strict';
import template from './keyWord.html!text';
import controller from './keyWordState.controller';

let keyWordComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordComponent;