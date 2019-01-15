// LINT_TAG A0F806A47C4B7A4155EEDC0DA6ACC65210620AC205609759C6634C4F7045DF80
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package active.directory.demo;

import javax.naming.ldap.LdapContext;

/**
 *
 * @author CSD5601
 */
public class DriverClass {
    
    public static void main(String[] args){
        
        try{
    LdapContext ctx = ActiveDirectory.getConnection("pankaj","Contractor123&","tip.tiptech.com");
    
     User user=ActiveDirectory.getUser("pankaj",ctx);
     
         user.showUserDetails();
      
     
     /*
     User[] users=ActiveDirectory.getUsers(ctx);
     
     for(User user1:users){
            System.out.println(user1.getCommonName());
            System.out.println(user1.getDistinguishedName());
        //     System.out.println(user1.getUserPrincipal());
            System.out.println(user1.getCanonicalName());
            System.out.println(user1.getUserAccountControl());
            System.out.println(user1.getAccountExpires());
     }
        
     
            System.out.println(user.getCommonName());
            System.out.println(user.getDistinguishedName());
            System.out.println(user.getUserPrincipal());
            System.out.println(user.getCanonicalName());
            System.out.println(user.getUserAccountControl());
            System.out.println(user.getAccountExpires());
            
     
            */
            
            
    ctx.close();
}
catch(Exception e){
    //Failed to authenticate user!
    e.printStackTrace();
}
    }
}
