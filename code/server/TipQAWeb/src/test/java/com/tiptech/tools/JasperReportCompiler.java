// One-shot dev utility to recompile a .jrxml file into its .jasper sibling.
// Invoked via: mvn test-compile exec:java -Dexec.mainClass="com.tiptech.tools.JasperReportCompiler" \
//                  -Dexec.classpathScope=test -Dexec.args="path/to/file.jrxml [more.jrxml ...]"
// Needed because the project's pom has no jasper-maven-plugin — .jasper binaries are
// pre-compiled by developers (typically via Jaspersoft Studio) and committed alongside
// the .jrxml. Modifying a .jrxml without recompiling its .jasper produces no runtime effect.
package com.tiptech.tools;

import net.sf.jasperreports.engine.JasperCompileManager;
import java.io.File;

public class JasperReportCompiler {
    public static void main(String[] args) throws Exception {
        if (args.length == 0) {
            System.err.println("Usage: JasperReportCompiler <file.jrxml> [more.jrxml ...]");
            System.exit(1);
        }
        for (String arg : args) {
            File jrxml = new File(arg);
            if (!jrxml.exists()) {
                System.err.println("[skip] missing: " + jrxml.getAbsolutePath());
                continue;
            }
            String dest = jrxml.getAbsolutePath().replaceFirst("\\.jrxml$", ".jasper");
            System.out.println("[compile] " + jrxml.getAbsolutePath());
            JasperCompileManager.compileReportToFile(jrxml.getAbsolutePath(), dest);
            System.out.println("[ok]      " + dest);
        }
    }
}
