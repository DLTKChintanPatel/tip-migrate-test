// LINT_TAG 5C06EC7AAFAE95F9719F75CF349541DE7D4AB754E5A8B215F50ACAC38914C459
'use strict';

import template from './acSecurityGroupQuery.html!text';
import controller from './acSecurityGroupQuery.controller';

let acSecurityGroupQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupQueryComponent;