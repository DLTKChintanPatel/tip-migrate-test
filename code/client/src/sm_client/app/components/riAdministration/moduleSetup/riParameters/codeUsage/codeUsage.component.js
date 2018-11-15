// LINT_TAG FE714B13809DCAC0D12FCB4CFD72FFFC0464210028068A66441667209A10FDA3
'use strict';
import template from './codeUsage.html!text';
import controller from './codeUsage.controller';

let codeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default codeUsageComponent;
