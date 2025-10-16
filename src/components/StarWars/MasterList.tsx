interface CharacterProps {
    masters: any;
}
const MasterList = ({ masters }: CharacterProps): React.ReactElement => {
    return (
        <ul>
             {
                masters?.map((master, index) => {
                    <li key={`${master}-${index}`}>{master}</li>
                })
            }
        </ul>
       
    )
}

export default MasterList