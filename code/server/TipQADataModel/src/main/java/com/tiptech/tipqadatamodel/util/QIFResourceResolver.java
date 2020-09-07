// LINT_TAG A8E1DFB1BDDE9CEB4A8AC2D8DC72F342AE8421466272AF5C3E315A72818AFEF9
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.QIFResourceInput;
import org.w3c.dom.ls.LSInput;
import org.w3c.dom.ls.LSResourceResolver;
import java.io.InputStream;

public abstract class QIFResourceResolver implements LSResourceResolver {

    public LSInput resolverResource(String type, String namespaceURI, String publicId, String systemId, String baseURI) {
        InputStream resourceAsStream = this.getClass().getClassLoader()
                .getResourceAsStream(systemId);
        return new QIFResourceInput(publicId, systemId, resourceAsStream);
    }
}
