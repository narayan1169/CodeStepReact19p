export default async function getSkills() {
    let response = await fetch('http://localhost:3000/skills');
    return response = await response.json();
}
