package DataCreation.Scenarios;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class autoLogin_generation extends ApplicationKeywords {

	BaseClass obj;

	public autoLogin_generation(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj = obj;
	}

	public void autoLogin_Generation()
	{

		login("admin", "admin");
		
		
	}
}
