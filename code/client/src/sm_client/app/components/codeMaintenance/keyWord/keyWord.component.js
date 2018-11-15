// LINT_TAG 822039853068E7BD80C70736CA5BD0E7930E78A1803718B6CA1DD2F1AEFA2DE8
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