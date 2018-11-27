// LINT_TAG CEF8DDF88A199FEFA013BA34C4ABD34C35906D0C6DB70927EDF2B59DA27DF28F
'use strict';

import template from './ncEscalationQuery.html!text';
import controller from './ncEscalationQuery.controller';

let ncEscalationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncEscalationQueryComponent;