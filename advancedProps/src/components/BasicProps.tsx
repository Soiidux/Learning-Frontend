import { useState } from "react";

interface ButtonProps {
  text: string,
  color: 'primary'|'secondary'|'danger'|'success',
  size: 'small'|'large',
  onClick(): void,
  disabled:boolean
}
function Button(props: ButtonProps) {
  return (
    <button
    onClick = {props.onClick}
    disabled={props.disabled}
    className={`
      px-6 py-2 rounded-lg font-medium transition-all duration-300
      ${props.size === 'small' ? 'text-sm px-4 py-1' : ''}
      ${props.size === 'large' ? 'text-lg px-8 py-3' : ''}
      ${props.color === 'primary' ? 'bg-blue-500 hover:bg-blue-600 text-white' : ''}
      ${props.color === 'secondary' ? 'bg-gray-500 hover:bg-gray-600 text-white' : ''}
      ${props.color === 'danger' ? 'bg-red-500 hover:bg-red-600 text-white' : ''}
      ${props.color === 'success' ? 'bg-green-500 hover:bg-green-600 text-white' : ''}
      ${props.disabled? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {props.text}
    </button>
  )
}

export default function BasicProps() {
  const [clickCount, setClickCount] = useState(0);
  return (
    <section className="p-8 bg-white rounded-xl shadow-2xl">
      <h2>Basic Props</h2>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita voluptatibus, unde voluptatum ab a officiis ex consequuntur obcaecati similique velit!</p>
      <br></br>
      <div className="space-y-4">
        <h3 className="font-semibold">Different colors</h3>
        <div className="flex flex-wrap gap-3">
          <Button
            text="Primary Button"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
            size="small"
            disabled={false}
          />
          <Button
            text="Secondary Button"
            color="secondary"
            onClick={() => setClickCount(clickCount + 1)}
            size="small"
            disabled={false}
          />
          <Button
            text="Danger Button"
            color="danger"
            onClick={() => setClickCount(clickCount + 1)}
            size="small"
            disabled={false}
          />
          <Button
            text="Success Button"
            color="success"
            onClick={() => setClickCount(clickCount + 1)}
            size="small"
            disabled={false}
          />
        </div>
        <h3 className="font-semibold">Different sizes</h3>
        <div className = "space-x-3">
          <Button
            text="Small"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
            size="small"
            disabled={false}
          />
          <Button
            text="Default"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
            disabled={false}
          />
          <Button
            text="Large"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
            size="large"
            disabled={false}
          />
        </div>
        <h3 className="font-semibold">Disabled and Enabled buttons</h3>
        <div className="space-x-3">
          <Button
            text="Disabled"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
            size="small"
            disabled={true}
          />
          <Button
            text="Enabled"
            color="primary"
            onClick={() => setClickCount(clickCount + 1)}
            size="small"
            disabled={false}
          />
        </div>
        <h3 className="font-semibold">Click Counter: <span className="text-blue-500">{clickCount}</span></h3>
      </div>
    </section>
  );
}