
function copyText(id){var e=document.getElementById(id);e.select();e.setSelectionRange(0,999999);navigator.clipboard.writeText(e.value).then(function(){alert('Copied!')})}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function val(id){return document.getElementById(id).value.trim()}
function setVal(id,v){document.getElementById(id).value=v}

function downloadText(id,filename){var blob=new Blob([document.getElementById(id).value],{type:'text/plain'});
var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();URL.revokeObjectURL(a.href)}
