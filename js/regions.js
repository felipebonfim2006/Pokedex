import {  link } from './main.js';

export function getRegionData() {
    axios.get(`${link}region`)
        .then(response => {
            const regionList = response.data.results;
        })
}