// LINT_TAG A55EA9472A20666695B80F9AB284C7319D66FE65B8D29E876D86B65E4E3156CE
'use strict';
import template from './assetLimitation.html!text';
import controller from './assetLimitation.controller';

let assetLimitationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetLimitationComponent;
