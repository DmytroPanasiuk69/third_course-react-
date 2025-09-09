function MyInfo(props) {
    return <ul>
        <li>Моє хобі: {props.hobby}</li>
        <li>Мій улюблений фільм: {props.film}</li>
        <li>Моє місто: {props.city}</li>
    </ul>
}

export default MyInfo;

