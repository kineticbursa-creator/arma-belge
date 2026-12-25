// Arma Ofis belge düzenleyicisinin adı ve Hakkında bilgisi.
var brandProductName = 'Arma Ofis';
var brandProductURL = 'https://github.com/kineticbursa-creator/arma-belge';
var brandProductFAQURL = brandProductURL;
addEventListener('load', function ekle(){
	var s = document.getElementById('coolwsd-version'), k = s && s.parentNode;
	if (!k) return setTimeout(ekle, 250);
	var d = document.createElement('div'), a = document.createElement('a'); d.id = 'altyapi'; d.dir = 'ltr';
	d.appendChild(document.createTextNode('LibreOffice ve Collabora Online açık kaynak kodundan derlenmiştir (MPL 2.0). '));
	a.href = brandProductURL; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Kaynak kodu ve lisanslar'; d.appendChild(a); k.parentNode.insertBefore(d, k);
});
