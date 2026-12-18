var settings = JSON.parse(prev.getResponseDataAsString())
var selectable = "lnbits_ln_address_extension" in settings
var path = props.getProperty("extensionsManifestPath") || "/lnbits/lnbits-extensions/refs/heads/main/extensions.json"
var manifest = "https://raw.githubusercontent.com" + path

// Use a pinned test release without adding lnaddress to the vetted registry.
var update = {
    lnbits_extensions_manifests: [
        manifest,
        manifest.replace(/\/extensions\.json$/, "/integration/lnaddress.json")
    ]
}
var original = {lnbits_extensions_manifests: settings.lnbits_extensions_manifests}
if (selectable) {
    original.lnbits_ln_address_extension = settings.lnbits_ln_address_extension
    update.lnbits_ln_address_extension = "lnurlp"
}

vars.put("testSettings", JSON.stringify(update))
vars.put("originalSettings", JSON.stringify(original))
vars.put("selectable", String(selectable))

// Older servers reject a second redirect at installation and activation.
vars.put("conflictStatus", selectable ? "200" : "500")
vars.put("lnurlpResultField", selectable ? "code" : "detail")
vars.put("lnurlpResult", selectable ? "lnurlp" :
    "Cannot redirect for extension 'lnurlp'. Already mapped by {'lnaddress'}.")
