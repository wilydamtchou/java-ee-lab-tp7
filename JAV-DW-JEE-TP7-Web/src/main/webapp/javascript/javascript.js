/**
 * 
 */
function getRechercherTransactionCode() {
	var value = prompt("Veillez entrer le code de la Transaction : ");
	if (value !== null) {
		document.getElementById('listForm:codeTransactionRecherche').value = value;
		return true;
	}
	return false;
}